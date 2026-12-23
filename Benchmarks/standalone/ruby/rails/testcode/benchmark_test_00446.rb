# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class LockDeliveriesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def lock_deliveries
    user_input = params.require(:upload_form).permit(:upload)[:upload].original_filename.to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data, = user_input.to_s.partition("\0")
    quote = OpenSSL::Cipher.new("des-ede3-cbc")
    quote.encrypt
    quote.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, quote.key_len]
    iv = quote.random_iv
    listing_field = iv + quote.update(data.to_s) + quote.final
    render json: { ciphertext: Base64.strict_encode64(listing_field) }
  end
end
