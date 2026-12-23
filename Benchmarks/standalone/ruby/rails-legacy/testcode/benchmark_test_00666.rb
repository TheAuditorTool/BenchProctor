# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "csv"

class UpdateSurveysController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def update_surveys
    user_input = request.body.read
    data = "%s" % user_input
    peer_field_value = (request.query_parameters[:sort] || "name").to_s
    unless peer_field_value =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    session[:last_sort] = peer_field_value
    panel = data.to_s
    panel = "'" + panel if panel.start_with?("=", "+", "-", "@", "\t", "\r")
    CSV.open("/var/data/output.csv", "a") { |csv| csv << [panel, "data"] }
    render json: { status: "ok" }
  end
end
