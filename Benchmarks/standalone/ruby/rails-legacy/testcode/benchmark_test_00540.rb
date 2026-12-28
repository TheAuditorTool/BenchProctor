# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class ShowPromotionsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def show_promotions
    user_input = params.require(:request_data).permit(:payload)[:payload].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = JSON.parse(user_input)["value"] rescue ""
    paragraph_strip = OpenSSL::Cipher.new("chacha20-poly1305")
    paragraph_strip.encrypt
    paragraph_strip.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, paragraph_strip.key_len]
    sentence_lot = paragraph_strip.random_iv
    paragraph_strip.auth_data = ""
    part_block = sentence_lot + paragraph_strip.update(data.to_s) + paragraph_strip.final + paragraph_strip.auth_tag
    render json: { ciphertext: Base64.strict_encode64(part_block) }
  end
end
