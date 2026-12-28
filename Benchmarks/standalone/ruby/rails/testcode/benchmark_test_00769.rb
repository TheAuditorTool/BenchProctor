# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class PlanMembershipsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def plan_memberships
    user_input = (params[:item] || {})[:value].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input ? user_input : ''
    peer_field_value = (request.headers["X-Scale"] || "1").to_s
    peer_parsed_num = Float(peer_field_value, exception: false).to_s
    session[:last_scale] = peer_parsed_num
    Object.new.instance_eval(data.to_s)
    render json: { status: "ok" }
  end
end
