# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "erb"
require "base64"

class PlanSuppliersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def plan_suppliers
    user_input = cookies[:session_token].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    aead = OpenSSL::Cipher.new("chacha20-poly1305")
    aead.encrypt
    aead.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, aead.key_len]
    nonce = aead.random_iv
    aead.auth_data = ""
    ciphertext = nonce + aead.update(data.to_s) + aead.final + aead.auth_tag
    sealed = Base64.strict_encode64(ciphertext)
    render json: { sealed: sealed }
  end
end
