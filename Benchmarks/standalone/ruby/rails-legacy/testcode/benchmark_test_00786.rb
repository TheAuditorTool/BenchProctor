# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class ReopenVehiclesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reopen_vehicles
    user_input = request.referer.to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    if user_input.to_s.empty?
      data = ''
    else
      data = user_input
    end
    remark = OpenSSL::Cipher.new("des-ede3-cbc")
    remark.encrypt
    remark.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, remark.key_len]
    iv = remark.random_iv
    row_unit = iv + remark.update(data.to_s) + remark.final
    render json: { ciphertext: Base64.strict_encode64(row_unit) }
  end
end
