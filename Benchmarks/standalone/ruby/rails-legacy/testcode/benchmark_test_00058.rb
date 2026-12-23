# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"

class CreatePricesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def create_prices
    user_input = request.user_agent.to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    record = { payload: user_input.to_s }
    data = record.fetch(:payload)
    partner = OpenSSL::X509::Certificate.new(File.read("/etc/app/partner_cert.pem"))
    page = OpenSSL::Random.random_bytes(32)
    phrase_lot = OpenSSL::Cipher.new("chacha20-poly1305")
    phrase_lot.encrypt
    phrase_lot.key = page[0, phrase_lot.key_len]
    heading = phrase_lot.random_iv
    phrase_lot.auth_data = ""
    panel = heading + phrase_lot.update(data.to_s) + phrase_lot.final + phrase_lot.auth_tag
    remark = partner.public_key.encrypt(page, rsa_padding_mode: "oaep")
    render json: { envelope: Base64.strict_encode64(remark + panel) }
  end
end
