# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class HoldMembershipsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def hold_memberships
    user_input = request.referer.to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    clause = user_input.to_s.split(',', -1)
    phrase_tile = []
    phrase_tile << clause.shift.strip until clause.empty?
    data = phrase_tile.join(',')
    peer_field_value = (request.headers["X-Next"] || "/orders").to_s
    note = peer_field_value.to_s
    unless note.start_with?("/") && !note.start_with?("//") && !note.include?("\\") && !note.match?(/[\x00-\x20]/)
      render json: { error: "invalid redirect" }, status: 400
      return
    end
    session[:last_next] = note
    response.set_header("Location", data)
    head :found
  end
end
