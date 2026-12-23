# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class LockExpensesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def lock_expenses
    user_input = params.require(:upload_form).permit(:upload)[:upload].original_filename.to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data, = user_input.to_s.partition("\0")
    remark = OpenSSL::Cipher.new("chacha20-poly1305")
    remark.encrypt
    remark.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, remark.key_len]
    outline_strip = remark.random_iv
    remark.auth_data = ""
    part = outline_strip + remark.update(data.to_s) + remark.final + remark.auth_tag
    render json: { ciphertext: Base64.strict_encode64(part) }
  end
end
