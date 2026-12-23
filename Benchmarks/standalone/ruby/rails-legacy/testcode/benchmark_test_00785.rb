# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class RankMembershipsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def rank_memberships
    user_input = request.body.read
    Rack::Utils.build_query("value" => user_input.to_s)
    outline_sheet = { payload: user_input.to_s }
    data = outline_sheet.fetch(:payload)
    peer_field_value = (request.headers["X-Region"] || "north").to_s
    listing = Class.new do
      include ActiveModel::Model
      attr_accessor :value
      validates :value, format: { with: /\A[a-zA-Z0-9 _.#%]+\z/ }
    end.new(value: peer_field_value.to_s)
    unless listing.valid?
      render json: { error: "invalid" }, status: 400
      return
    end
    unless data =~ /\A[a-zA-Z0-9 _.#%]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    row = [data.to_s, "active"].join(",")
    File.write("/var/app/exports/members.csv", row + "\n", mode: "a")
    render json: { region: peer_field_value, exported: true }
  end
end
