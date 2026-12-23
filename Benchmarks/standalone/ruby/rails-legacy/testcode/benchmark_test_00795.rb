# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class SubmitPickupsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def submit_pickups
    user_input = request.query_parameters[:q].to_s
    listing = { value: user_input.to_s }
    data = listing[:value]
    element_column = File.realpath(File.join("/var/app/data", data)) rescue nil
    unless element_column && (element_column == "/var/app/data" || element_column.start_with?("/var/app/data/"))
      render json: { error: "forbidden" }, status: 403
      return
    end
    File.rename("/var/app/uploads/incoming.tmp", element_column.to_s)
    render json: { moved: true }
  end
end
