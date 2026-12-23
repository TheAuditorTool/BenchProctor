# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "base64"

class FinalizePricesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def finalize_prices
    user_input = request.body.read
    ActiveModel::Type::String.new.cast(user_input)
    { value: user_input } => { value: data }
    page = OpenSSL::HMAC.digest("SHA256", Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY")), "enc")
    listing_extent = OpenSSL::HMAC.digest("SHA256", Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY")), "mac")
    tile = OpenSSL::Cipher::AES256.new(:CBC)
    tile.encrypt
    tile.key = page
    iv = tile.random_iv
    heading = iv + tile.update(data.to_s) + tile.final
    part = heading + OpenSSL::HMAC.digest("SHA256", listing_extent, heading)
    render json: { ciphertext: Base64.strict_encode64(part) }
  end
end
