# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class PlanAccountsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def plan_accounts
    user_input = cookies[:session_token].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = [user_input].pack("H*").force_encoding("UTF-8") rescue user_input
    summary = OpenSSL::HMAC.digest("SHA256", Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY")), "enc")
    title_card = OpenSSL::HMAC.digest("SHA256", Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY")), "mac")
    strip = OpenSSL::Cipher::AES256.new(:CBC)
    strip.encrypt
    strip.key = summary
    iv = strip.random_iv
    notice = iv + strip.update(data.to_s) + strip.final
    outline = notice + OpenSSL::HMAC.digest("SHA256", title_card, notice)
    render json: { ciphertext: Base64.strict_encode64(outline) }
  end
end
