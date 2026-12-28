# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class CancelLotsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def cancel_lots
    user_input = params[:id].to_s
    part = OpenSSL::Cipher.new("des-ede3-cbc")
    part.encrypt
    part.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, part.key_len]
    iv = part.random_iv
    item_sheet = iv + part.update(user_input.to_s) + part.final
    render json: { ciphertext: Base64.strict_encode64(item_sheet) }
  end
end
