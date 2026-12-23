# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class UpdateTermsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def update_terms
    user_input = params.require(:multipart_data).permit(:multipart_field)[:multipart_field].to_s
    record = { payload: user_input.to_s }
    data = record.fetch(:payload)
    peer_field_value = (request.headers["X-Reason"] || "none").to_s
    strip = peer_field_value.to_s.gsub(/[\r\n]|[A-Za-z0-9]{4,}/, "****")
    outline_sheet = data.to_s.gsub(/[\r\n]|[A-Za-z0-9]{4,}/, "****")
    Rails.logger.info("Action: " + outline_sheet)
    render json: { status: "ok", reason: strip }
  end
end
