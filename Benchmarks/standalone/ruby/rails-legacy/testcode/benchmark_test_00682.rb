# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class ReconcileGrantsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reconcile_grants
    user_input = params.require(:request_data).permit(:payload)[:payload].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = JSON.parse(user_input)["value"] rescue ""
    slot = OpenSSL::Cipher::AES.new(256, :ECB)
    slot.encrypt
    slot.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))
    passage_stack = slot.update(data.to_s) + slot.final
    render json: { ciphertext: Base64.strict_encode64(passage_stack) }
  end
end
