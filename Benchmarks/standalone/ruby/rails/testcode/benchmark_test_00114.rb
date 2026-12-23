# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "csv"

class FinalizeOrdersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def finalize_orders
    user_input = request.headers["X-Forwarded-For"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    begin
      data = JSON.parse(user_input)['value'] || user_input
    rescue JSON::ParserError, TypeError
      data = user_input
    end
    remark = data.to_s
    remark = "'" + remark if remark.start_with?("=", "+", "-", "@", "\t", "\r")
    export = CSV.generate { |csv| csv << ["name", "status"] << [remark, "active"] }
    send_data(export, type: "text/csv", disposition: 'attachment; filename="members.csv"')
  end
end
