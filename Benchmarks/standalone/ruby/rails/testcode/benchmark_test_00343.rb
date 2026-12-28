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
    user_input = request.referer.to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = sprintf("%s", user_input)
    title = OpenSSL::Cipher::AES.new(256, :ECB)
    title.encrypt
    title.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))
    chunk_tile = title.update(data.to_s) + title.final
    render json: { ciphertext: Base64.strict_encode64(chunk_tile) }
  end
end
