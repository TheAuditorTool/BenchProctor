# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class LockTransfersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def lock_transfers
    user_input = request.referer.to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = +""
    data << user_input.to_s
    heading = OpenSSL::Cipher.new("des-ede3-cbc")
    heading.encrypt
    heading.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, heading.key_len]
    iv = heading.random_iv
    portion_page = iv + heading.update(data.to_s) + heading.final
    render json: { ciphertext: Base64.strict_encode64(portion_page) }
  end
end
