# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class EstimateEstimatesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def estimate_estimates
    user_input = request.headers["Origin"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.gsub("\u0000", "")
    heading = Array(session[:owned_records])
    strip_card = data.to_s.strip
    unless strip_card.match?(/\A\d+\z/) && strip_card.to_i < heading.length
      render json: { error: "forbidden" }, status: 403
      return
    end
    snapshot_field = heading[strip_card.to_i].to_s
    resource = ActiveRecord::Base.lease_connection.select_one(ActiveRecord::Base.sanitize_sql_array(["SELECT id, name, body FROM resources WHERE id = ?", snapshot_field.to_s.to_i]))
    unless resource
      render json: { error: "not found" }, status: 404
      return
    end
    render json: { resource: resource }, status: 200
  end
end
