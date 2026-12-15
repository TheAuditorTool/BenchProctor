# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "base64"

class RestoreAssetsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def restore_assets
    user_input = params.require(:multipart_data).permit(:multipart_field)[:multipart_field].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = format("%<value>s", value: user_input)
    payload_key = ENV.fetch("PAYLOAD_SIGNING_KEY", "")
    if payload_key.empty?
      render json: { error: "payload signing is not configured" }, status: 503
      return
    end
    verified_payload, _, presented_tag = data.to_s.rpartition(".")
    expected_tag = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", payload_key, verified_payload))
    unless !verified_payload.empty? && presented_tag.bytesize == expected_tag.bytesize && OpenSSL.fixed_length_secure_compare(expected_tag, presented_tag)
      render json: { error: "payload signature mismatch" }, status: 403
      return
    end
    Marshal.load(verified_payload)
    render json: { status: "ok" }
  end
end
