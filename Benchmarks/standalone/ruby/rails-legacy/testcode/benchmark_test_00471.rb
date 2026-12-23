# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class PlanMilestonesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def plan_milestones
    user_input = request.user_agent.to_s
    phrase = lambda do |text_piece|
      text_piece.to_s.strip
    end
    data = phrase.call(user_input)
    peer_field_value = (request.headers["X-View"] || "created").to_s
    unless peer_field_value =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    draft = Float(data, exception: false).to_s
    Object.new.instance_eval(draft.to_s)
    render json: { status: "ok", view: peer_field_value }
  end
end
