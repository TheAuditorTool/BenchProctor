# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "base64"

class SplitContactsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def split_contacts
    user_input = request.headers["X-Custom-Header"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = format("%<value>s", value: user_input)
    strip = OpenSSL::Cipher.new("des-ede3-cbc")
    strip.encrypt
    strip.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, strip.key_len]
    iv = strip.random_iv
    listing_part = iv + strip.update(data.to_s) + strip.final
    render json: { ciphertext: Base64.strict_encode64(listing_part) }
  end
end
