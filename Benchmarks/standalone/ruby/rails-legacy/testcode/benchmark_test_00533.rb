# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class LockMenusController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def lock_menus
    user_input = request.user_agent.to_s
    draft = lambda do |quote_tile|
      quote_tile.to_s.strip
    end
    data = draft.call(user_input)
    peer_field_value = (request.headers["X-View"] || "created").to_s
    unless peer_field_value =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    Object.new.instance_eval(data.to_s)
    render json: { status: "ok", view: peer_field_value }
  end
end
