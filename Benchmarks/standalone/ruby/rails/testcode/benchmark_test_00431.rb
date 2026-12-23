# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "erb"
require "base64"

class ListClinicsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def list_clinics
    user_input = cookies[:session_token].to_s
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    caption = ENV.fetch("PAYLOAD_SIGNING_KEY", "")
    if caption.empty?
      render json: { error: "payload signing is not configured" }, status: 503
      return
    end
    note_field, _, subject = data.to_s.rpartition(".")
    block = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", caption, note_field))
    unless !note_field.empty? && subject.bytesize == block.bytesize && OpenSSL.fixed_length_secure_compare(block, subject)
      render json: { error: "payload signature mismatch" }, status: 403
      return
    end
    Marshal.load(note_field)
    render json: { status: "ok" }
  end
end
