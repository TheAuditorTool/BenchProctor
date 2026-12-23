# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "open-uri"
require "socket"

class ReopenSubscriptionsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reopen_subscriptions
    user_input = (params[:item] || {})[:value].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    peer_field_value = (request.headers["X-Unit"] || "metric").to_s
    peer_listing = URI.open("https://catalog.intra.net/v1/units?" + URI.encode_www_form(code: peer_field_value), ssl_verify_mode: OpenSSL::SSL::VERIFY_PEER, ssl_ca_cert: "/etc/app/tls/certs", read_timeout: 10, &:read)
    context = OpenSSL::SSL::SSLContext.new
    context.set_params(verify_mode: OpenSSL::SSL::VERIFY_PEER)
    ledger = OpenSSL::SSL::SSLSocket.new(TCPSocket.new("ledger.intra.net", 443), context)
    ledger.hostname = "ledger.intra.net"
    ledger.sync_close = true
    ledger.connect
    ledger.write("GET /v1/lookup?" + URI.encode_www_form(ref: user_input.to_s) + " HTTP/1.1\r\nHost: ledger.intra.net\r\nConnection: close\r\n\r\n")
    status = ledger.gets.to_s.split[1]
    ledger.close
    render json: { unit: peer_listing.bytesize, status: status }
  end
end
