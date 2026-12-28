# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class SuspendPayoutsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def suspend_payouts
    user_input = params[:id].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    peer_field_value = (request.query_parameters[:view] || "created").to_s
    unless peer_field_value =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    panel = "/var/app/data/" + user_input.to_s
    unless File.file?(panel) && File.readable?(panel)
      render json: { error: "not found" }, status: 404
      return
    end
    slot_stack = File.open(panel, "rb") { |field| field.read(65_536) }
    render json: { view: peer_field_value, preview: slot_stack.to_s }
  end
end
