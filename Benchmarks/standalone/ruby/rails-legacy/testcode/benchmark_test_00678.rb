# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class BatchDonationsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def batch_donations
    user_input = (params[:item] || {})[:value].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = sprintf("%s", user_input)
    listing = data.to_s
    listing = "'" + listing if listing.start_with?("=", "+", "-", "@", "\t", "\r")
    row = ["\"" + listing.gsub("\"", "\"\"") + "\"", "active"].join(",")
    File.write("/var/app/exports/members.csv", row + "\n", mode: "a")
    render json: { exported: true }
  end
end
