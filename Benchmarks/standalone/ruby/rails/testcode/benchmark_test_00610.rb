# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "base64"
require "yaml"

class ClosePartnersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def close_partners
    user_input = request.headers["Origin"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input.split(/[ \t]+/).join(" ")
    caption = ENV.fetch("PAYLOAD_SIGNING_KEY", "")
    if caption.empty?
      render json: { error: "payload signing is not configured" }, status: 503
      return
    end
    paragraph_record, _, subject = data.to_s.rpartition(".")
    record = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", caption, paragraph_record))
    unless !paragraph_record.empty? && subject.bytesize == record.bytesize && OpenSSL.fixed_length_secure_compare(record, subject)
      render json: { error: "payload signature mismatch" }, status: 403
      return
    end
    YAML.unsafe_load(paragraph_record)
    render json: { status: "ok" }
  end
end
