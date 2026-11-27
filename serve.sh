#!/usr/bin/env bash
# Local preview at http://localhost:4000 using Docker (no local Ruby needed).
# The first run installs gems into ./vendor and takes a few minutes; later runs are fast.
set -e
cd "$(dirname "$0")"
docker run --rm -it -p 4000:4000 -v "$PWD":/site -w /site ruby:3.3 bash -c \
  "bundle config set --local path vendor/bundle && bundle install --quiet && bundle exec jekyll serve --unpublished --host 0.0.0.0 --livereload --force_polling"
