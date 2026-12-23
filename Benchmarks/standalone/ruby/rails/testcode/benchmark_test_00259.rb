# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "base64"

class PriceBadgesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def price_badges
    user_input = params.require(:request_data).permit(:payload)[:payload].to_s
    ActiveModel::Type::String.new.cast(user_input)
    subject = { "value" => "", "mode" => "plain" }.merge("value" => user_input)
    data = subject["value"]
    portion_sheet = ENV.fetch("PAYLOAD_SIGNING_KEY", "")
    if portion_sheet.empty?
      render json: { error: "payload signing is not configured" }, status: 503
      return
    end
    record, _, outline = data.to_s.rpartition(".")
    page = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", portion_sheet, record))
    unless !record.empty? && outline.bytesize == page.bytesize && OpenSSL.fixed_length_secure_compare(page, outline)
      render json: { error: "payload signature mismatch" }, status: 403
      return
    end
    JSON.parse(record, create_additions: true)
    render json: { status: "ok" }
  end
end
