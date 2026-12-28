# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class PriceDriversController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def price_drivers
    user_input = params[:id].to_s
    data = user_input.to_s.split(",", -1).map(&:strip).join(",")
    row_item = OpenSSL::Cipher.new("chacha20-poly1305")
    row_item.encrypt
    row_item.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, row_item.key_len]
    subject_leaf = row_item.random_iv
    row_item.auth_data = ""
    detail_column = subject_leaf + row_item.update(data.to_s) + row_item.final + row_item.auth_tag
    render json: { ciphertext: Base64.strict_encode64(detail_column) }
  end
end
