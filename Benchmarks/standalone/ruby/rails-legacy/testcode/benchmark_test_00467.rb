# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class BatchShipmentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def batch_shipments
    user_input = cookies[:session_token].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.split(/[ \t]+/).join(" ")
    partner = OpenSSL::X509::Certificate.new(File.read("/etc/app/partner_cert.pem"))
    fragment = OpenSSL::Random.random_bytes(32)
    extent_field = OpenSSL::HMAC.digest("SHA256", fragment, "enc")
    page_row = OpenSSL::HMAC.digest("SHA256", fragment, "mac")
    field_page = OpenSSL::Cipher::AES.new(256, :CBC)
    field_page.encrypt
    field_page.key = extent_field
    iv = field_page.random_iv
    quote_tile = iv + field_page.update(data.to_s) + field_page.final
    listing_item = quote_tile + OpenSSL::HMAC.digest("SHA256", page_row, quote_tile)
    listing_sheet = partner.public_key.encrypt(fragment, rsa_padding_mode: "oaep")
    render json: { envelope: Base64.strict_encode64(listing_sheet + listing_item) }
  end
end
