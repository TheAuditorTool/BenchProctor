# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "base64"

class ReserveRegistrationsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reserve_registrations
    user_input = request.headers["X-Custom-Header"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    { value: user_input } => { value: data }
    partner = OpenSSL::X509::Certificate.new(File.read("/etc/app/partner_cert.pem"))
    data_key = OpenSSL::Random.random_bytes(32)
    aead = OpenSSL::Cipher::AES256.new(:GCM)
    aead.encrypt
    aead.key = data_key[0, aead.key_len]
    nonce = aead.random_iv
    aead.auth_data = ""
    ciphertext = nonce + aead.update(data.to_s) + aead.final + aead.auth_tag
    wrapped_key = partner.public_key.encrypt(data_key, rsa_padding_mode: "oaep")
    render json: { envelope: Base64.strict_encode64(wrapped_key + ciphertext) }
  end
end
