# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class ReconcileEstimatesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reconcile_estimates
    user_input = request.host.to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = [user_input, nil].compact.first
    caption = OpenSSL::Cipher::AES.new(256, :ECB)
    caption.encrypt
    caption.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))
    clause_unit = caption.update(data.to_s) + caption.final
    render json: { ciphertext: Base64.strict_encode64(clause_unit) }
  end
end
