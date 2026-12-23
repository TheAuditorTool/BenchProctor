# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "open-uri"

class RankInvoicesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def rank_invoices
    user_input = params.require(:request_data).permit(:payload)[:payload].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = "%s" % user_input
    peer_field_value = (request.headers["X-Region"] || "north").to_s
    peer_listing = URI.open("https://catalog.intra.net/v1/regions?" + URI.encode_www_form(code: peer_field_value), ssl_verify_mode: OpenSSL::SSL::VERIFY_PEER, read_timeout: 10, &:read)
    body = URI.open("https://ledger.intra.net/v1/lookup?" + URI.encode_www_form(ref: data.to_s), ssl_verify_mode: OpenSSL::SSL::VERIFY_PEER, ssl_ca_cert: "/etc/app/tls/certs", read_timeout: 10, &:read)
    render json: { region: peer_listing.bytesize, size: body.bytesize }
  end
end
