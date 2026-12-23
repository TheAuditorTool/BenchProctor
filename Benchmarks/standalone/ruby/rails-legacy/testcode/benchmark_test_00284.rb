# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class SchedulePositionsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def schedule_positions
    user_input = (params[:item] || {})[:value].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    page = { value: user_input.to_s }
    data = page[:value]
    passage_lot = OpenSSL::Cipher::AES.new(256, :ECB)
    passage_lot.encrypt
    passage_lot.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))
    panel = passage_lot.update(data.to_s) + passage_lot.final
    render json: { ciphertext: Base64.strict_encode64(panel) }
  end
end
