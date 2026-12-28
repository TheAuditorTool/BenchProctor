# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class UnlockToursController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def unlock_tours
    user_input = (params[:item] || {})[:value].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    begin
      data = JSON.parse(user_input)['value'] || user_input
    rescue JSON::ParserError, TypeError
      data = user_input
    end
    cell = OpenSSL::Cipher::AES.new(256, :GCM)
    cell.encrypt
    cell.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))
    title_stack = cell.random_iv
    slot = title_stack + cell.update(data.to_s) + cell.final + cell.auth_tag
    render json: { ciphertext: Base64.strict_encode64(slot) }
  end
end
