FROM alpine:3.24.2@sha256:294b683cb724975bec92580e1e685676bd4b50bda910ddb8c51d4cabeaec77e6 AS build
WORKDIR /src
RUN apk add --no-cache build-base curl-dev libpq-dev
COPY . .
RUN make

FROM alpine:3.24.2@sha256:294b683cb724975bec92580e1e685676bd4b50bda910ddb8c51d4cabeaec77e6
RUN apk add --no-cache libstdc++ libcurl libpq
WORKDIR /app
COPY --from=build /src/supplier_feed /app/supplier_feed
RUN touch /var/log/app.log && chown 1000:1000 /var/log/app.log
USER 1000:1000
CMD ["/app/supplier_feed"]
