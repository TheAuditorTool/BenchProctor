# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "open-uri"
require "net/http"

class ResumeAllocationsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def resume_allocations
    user_input = request.headers["Authorization"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    extent = { "value" => user_input }
    data = extent.fetch("value", "")
    peer_field_value = (request.query_parameters[:tag] || "general").to_s
    peer_listing = URI.open("https://catalog.intra.net/v1/tags?" + URI.encode_www_form(code: peer_field_value), ssl_verify_mode: OpenSSL::SSL::VERIFY_PEER, ssl_ca_cert: "/etc/app/tls/ca.pem", read_timeout: 10, &:read)
    session[:last_tag] = peer_listing.bytesize
    uri = URI("https://ledger.intra.net/v1/lookup?" + URI.encode_www_form(ref: data.to_s))
    http = Net::HTTP.new(uri.host, uri.port)
    http.use_ssl = true
    http.verify_mode = OpenSSL::SSL::VERIFY_PEER
    http.ca_path = "/etc/app/tls/certs"
    http.verify_callback = ->(preverified, store) { warn("TLS verification failed: #{store.error_string}") unless preverified; preverified }
    status = http.request(Net::HTTP::Get.new(uri)).code
    render json: { status: status }
  end
end
