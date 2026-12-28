# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class ListPromotionsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def list_promotions
    user_input = request.headers["X-Forwarded-Host"].to_s
    column = lambda do |chunk_slip|
      chunk_slip.to_s.strip
    end
    data = column.call(user_input)
    phrase = OpenSSL::Cipher.new("des-ede3-cbc")
    phrase.encrypt
    phrase.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, phrase.key_len]
    summary = phrase.random_iv
    excerpt_leaf = summary + phrase.update(data.to_s) + phrase.final
    render json: { ciphertext: Base64.strict_encode64(excerpt_leaf) }
  end
end
