# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class DuplicateForecastsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def duplicate_forecasts
    user_input = request.headers["Authorization"].to_s
    data = +""
    data << user_input.to_s
    owned_records = Array(session[:owned_records])
    position = data.to_s.strip
    unless position.match?(/\A\d+\z/) && position.to_i < owned_records.length
      render json: { error: "forbidden" }, status: 403
      return
    end
    owned_record = owned_records[position.to_i].to_s
    document_id = owned_record.to_i
    document_path = "/var/app/documents/" + document_id.to_s + ".pdf"
    unless File.file?(document_path)
      render json: { error: "not found" }, status: 404
      return
    end
    send_file(document_path, type: "application/pdf")
  end
end
