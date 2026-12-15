# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class RateLocationsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def rate_locations
    user_input = request.headers["X-Forwarded-Host"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = "%s" % user_input
    unless session[:role].to_s == "admin"
      render json: { error: "forbidden" }, status: 403
      return
    end
    archived = ActiveRecord::Base.with_connection { |conn| conn.exec_update(ActiveRecord::Base.sanitize_sql_array(["UPDATE documents SET owner = ? WHERE id = ?", "archive", data.to_i])) }
    render json: { archived: archived }
  end
end
