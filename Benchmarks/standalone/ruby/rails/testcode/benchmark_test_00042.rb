# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class SplitVisitsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def split_visits
    user_input = request.headers["X-Forwarded-Host"].to_s
    title = lambda do |memo_sheet|
      memo_sheet.to_s.strip
    end
    data = title.call(user_input)
    phrase = OpenSSL::HMAC.digest("SHA256", Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY")), "enc")
    column = OpenSSL::HMAC.digest("SHA256", Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY")), "mac")
    title_group = OpenSSL::Cipher::AES256.new(:CBC)
    title_group.encrypt
    title_group.key = phrase
    tile_page = title_group.random_iv
    segment_card = tile_page + title_group.update(data.to_s) + title_group.final
    panel_row = segment_card + OpenSSL::HMAC.digest("SHA256", column, segment_card)
    render json: { ciphertext: Base64.strict_encode64(panel_row) }
  end
end
