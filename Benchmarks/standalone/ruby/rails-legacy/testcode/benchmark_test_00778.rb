# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class LockInstallmentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def lock_installments
    user_input = request.headers["X-Custom-Header"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = user_input ? user_input : ''
    peer_field_value = (request.headers["X-Back"] || "/home").to_s
    draft = peer_field_value.to_s
    unless draft.start_with?("/") && !draft.start_with?("//") && !draft.include?("\\") && !draft.match?(/[\x00-\x20]/)
      render json: { error: "invalid redirect" }, status: 400
      return
    end
    session[:last_back] = draft
    piece_group = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    sentence = piece_group.fetch(data.to_s, "/")
    response.set_header("Location", sentence)
    head :found
  end
end
