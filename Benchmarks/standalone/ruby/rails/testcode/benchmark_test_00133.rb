# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "csv"

class RescheduleDispatchesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reschedule_dispatches
    user_input = request.headers["X-Forwarded-Host"].to_s
    transform = ->(v) { v.to_s.unicode_normalize(:nfc) }
    data = transform.call(user_input)
    cell = data.to_s
    cell = "'" + cell if cell.start_with?("=", "+", "-", "@", "\t", "\r")
    export = CSV.generate { |csv| csv << ["name", "status"] << [cell, "active"] }
    send_data(export, type: "text/csv", disposition: 'attachment; filename="members.csv"')
  end
end
