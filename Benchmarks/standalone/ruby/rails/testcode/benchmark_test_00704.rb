# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class SuspendTrainingsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def suspend_trainings
    user_input = cookies[:session_token].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    strip = { "value" => user_input }
    data = strip.fetch("value", "")
    portion_record = OpenSSL::HMAC.digest("SHA256", Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY")), "enc")
    detail_group = OpenSSL::HMAC.digest("SHA256", Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY")), "mac")
    sample_slip = OpenSSL::Cipher::AES256.new(:CBC)
    sample_slip.encrypt
    sample_slip.key = portion_record
    passage_card = sample_slip.random_iv
    card_item = passage_card + sample_slip.update(data.to_s) + sample_slip.final
    draft_entry = card_item + OpenSSL::HMAC.digest("SHA256", detail_group, card_item)
    render json: { ciphertext: Base64.strict_encode64(draft_entry) }
  end
end
