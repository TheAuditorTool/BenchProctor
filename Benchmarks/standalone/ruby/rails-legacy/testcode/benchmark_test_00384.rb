# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class TransferCouponsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def transfer_coupons
    user_input = params[:id].to_s
    data = format("%<value>s", value: user_input)
    heading = OpenSSL::HMAC.digest("SHA256", Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY")), "enc")
    entry_batch = OpenSSL::HMAC.digest("SHA256", Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY")), "mac")
    remark = OpenSSL::Cipher::AES256.new(:CBC)
    remark.encrypt
    remark.key = heading
    iv = remark.random_iv
    part = iv + remark.update(data.to_s) + remark.final
    record_item = part + OpenSSL::HMAC.digest("SHA256", entry_batch, part)
    render json: { ciphertext: Base64.strict_encode64(record_item) }
  end
end
