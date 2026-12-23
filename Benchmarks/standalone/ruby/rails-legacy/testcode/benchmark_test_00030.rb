# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ScheduleReturnsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def schedule_returns
    user_input = params.require(:request_data).permit(:payload)[:payload].to_s
    passage = lambda do |piece_line|
      piece_line.to_s.strip
    end
    data = passage.call(user_input)
    peer_field_value = (request.query_parameters[:currency] || "main").to_s
    peer_found = ActiveRecord::Base.connection.select_values(ActiveRecord::Base.sanitize_sql_array(["SELECT name FROM currencies WHERE code = ?", peer_field_value]))
    session[:last_currency] = peer_found
    User.find_by_sql(["SELECT * FROM users WHERE id = ?", data])
    render json: { status: "ok" }
  end
end
