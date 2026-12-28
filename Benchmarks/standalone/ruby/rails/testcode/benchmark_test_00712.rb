# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"

class CloseDonationsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def close_donations
    user_input = request.query_parameters[:q].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = [user_input, nil].compact.first
    partner = OpenSSL::X509::Certificate.new(File.read("/etc/app/partner_cert.pem"))
    phrase = OpenSSL::Random.random_bytes(32)
    posting_item = OpenSSL::Cipher.new("chacha20-poly1305")
    posting_item.encrypt
    posting_item.key = phrase[0, posting_item.key_len]
    notice_block = posting_item.random_iv
    posting_item.auth_data = ""
    record_field = notice_block + posting_item.update(data.to_s) + posting_item.final + posting_item.auth_tag
    element_card = partner.public_key.encrypt(phrase, rsa_padding_mode: "oaep")
    render json: { envelope: Base64.strict_encode64(element_card + record_field) }
  end
end
