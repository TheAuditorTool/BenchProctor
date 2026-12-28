# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class RankClinicsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def rank_clinics
    user_input = params[:id].to_s
    data = format("%<value>s", value: user_input)
    cell = OpenSSL::Cipher::AES.new(256, :ECB)
    cell.encrypt
    cell.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))
    chunk_sheet = cell.update(data.to_s) + cell.final
    render json: { ciphertext: Base64.strict_encode64(chunk_sheet) }
  end
end
