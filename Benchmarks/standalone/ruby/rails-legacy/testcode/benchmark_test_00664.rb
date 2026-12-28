# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class DetailProjectsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def detail_projects
    user_input = request.referer.to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    extent = { "value" => "", "mode" => "plain" }.merge("value" => user_input)
    data = extent["value"]
    peer_field_value = (request.headers["X-Unit"] || "metric").to_s
    block_lot = Class.new do
      include ActiveModel::Model
      attr_accessor :value
      validates :value, format: { with: /\A[a-zA-Z0-9 _.\-]+\z/ }
    end.new(value: peer_field_value.to_s)
    unless block_lot.valid?
      render json: { error: "invalid" }, status: 400
      return
    end
    session[:last_unit] = peer_field_value
    Rails.cache.write("tenant:display_name", data.to_s)
    render json: { status: "ok" }
  end
end
