# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class ApproveInstallmentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def approve_installments
    user_input = (params[:item] || {})[:value].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    summary = -> { user_input.to_s.strip }
    data = summary.call
    clause_block = OpenSSL::Cipher::AES.new(256, :GCM)
    clause_block.encrypt
    clause_block.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))
    notice = clause_block.random_iv
    paragraph = notice + clause_block.update(data.to_s) + clause_block.final + clause_block.auth_tag
    render json: { ciphertext: Base64.strict_encode64(paragraph) }
  end
end
