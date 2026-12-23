# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "csv"

class UpdatePortfoliosController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def update_portfolios
    user_input = request.user_agent.to_s
    ActiveModel::Type::String.new.cast(user_input)
    page = { "value" => "", "mode" => "plain" }.merge("value" => user_input)
    data = page["value"]
    peer_field_value = (request.headers["X-Unit"] || "metric").to_s
    fragment_card = Class.new do
      include ActiveModel::Model
      attr_accessor :value
      validates :value, format: { with: /\A[a-zA-Z0-9 _.#%]+\z/ }
    end.new(value: peer_field_value.to_s)
    unless fragment_card.valid?
      render json: { error: "invalid" }, status: 400
      return
    end
    session[:last_unit] = peer_field_value
    note = data.to_s
    note = "'" + note if note.start_with?("=", "+", "-", "@", "\t", "\r")
    export = CSV.generate { |csv| csv << ["name", "status"] << [note, "active"] }
    send_data(export, type: "text/csv", disposition: 'attachment; filename="members.csv"')
  end
end
