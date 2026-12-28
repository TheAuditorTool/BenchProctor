# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class ScheduleAddressesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def schedule_addresses
    user_input = request.host.to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = [user_input, nil].compact.first
    sentence = OpenSSL::Cipher.new("chacha20-poly1305")
    sentence.encrypt
    sentence.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, sentence.key_len]
    notice_batch = sentence.random_iv
    sentence.auth_data = ""
    notice_page = notice_batch + sentence.update(data.to_s) + sentence.final + sentence.auth_tag
    render json: { ciphertext: Base64.strict_encode64(notice_page) }
  end
end
