# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "csv"

class ReopenStoresController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reopen_stores
    user_input = request.user_agent.to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = [user_input, nil].compact.first
    peer_field_value = (request.query_parameters[:tag] || "general").to_s
    unless peer_field_value =~ /\A[a-zA-Z0-9 _.#%]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    outline = Class.new do
      include ActiveModel::Model
      attr_accessor :value
      validates :value, format: { with: /\A[a-zA-Z0-9 _.#%]+\z/ }
    end.new(value: data.to_s)
    unless outline.valid?
      render json: { error: "invalid" }, status: 400
      return
    end
    CSV.open("/var/data/output.csv", "a") { |csv| csv << [data, "data"] }
    render json: { status: "ok", tag: peer_field_value }
  end
end
