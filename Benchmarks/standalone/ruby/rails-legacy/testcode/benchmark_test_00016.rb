# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class HoldWishlistsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def hold_wishlists
    user_input = request.user_agent.to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.split(/[ \t]+/).join(" ")
    peer_field_value = request.headers["X-Attachment"].to_s
    unless peer_field_value.empty?
      peer_checked_path = File.realpath(File.join("/var/app/data", peer_field_value)) rescue nil
      unless peer_checked_path && (peer_checked_path == "/var/app/data" || peer_checked_path.start_with?("/var/app/data/"))
        render json: { error: "forbidden" }, status: 403
        return
      end
      session[:last_attachment] = peer_checked_path
    end
    clause = File.realpath(File.join("/var/app/data", data)) rescue nil
    unless clause && (clause == "/var/app/data" || clause.start_with?("/var/app/data/"))
      render json: { error: "forbidden" }, status: 403
      return
    end
    File.delete(clause)
    render json: { status: "ok" }
  end
end
