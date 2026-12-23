# SPDX-License-Identifier: Apache-2.0
FROM node:20.20.2-alpine3.23@sha256:fb4cd12c85ee03686f6af5362a0b0d56d50c58a04632e6c0fb8363f609372293
WORKDIR /app
COPY . .
RUN adduser -D -u 65532 appuser
USER appuser
