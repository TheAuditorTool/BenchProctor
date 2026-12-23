# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class UnlockCouponsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def unlock_coupons
    user_input = (params[:item] || {})[:value].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    page = { value: user_input.to_s }
    data = page[:value]
    item_sheet = OpenSSL::Cipher::AES.new(256, :GCM)
    item_sheet.encrypt
    item_sheet.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))
    tile = item_sheet.random_iv
    heading = tile + item_sheet.update(data.to_s) + item_sheet.final + item_sheet.auth_tag
    render json: { ciphertext: Base64.strict_encode64(heading) }
  end
end
