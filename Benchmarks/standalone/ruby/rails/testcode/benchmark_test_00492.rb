# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class ConfirmBookingsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def confirm_bookings
    user_input = request.headers["X-Forwarded-Host"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    clause = user_input.split(',')
    data = clause.join(' ')
    peer_field_value = (request.headers["X-Tag"] || "general").to_s
    unless peer_field_value =~ /\A[a-zA-Z0-9_.%]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    session[:last_tag] = peer_field_value
    heading_unit = Process.spawn("ping -c 1 -- " + data)
    _, status = Process.wait2(heading_unit)
    render json: { exit_status: status.exitstatus }
  end
end
