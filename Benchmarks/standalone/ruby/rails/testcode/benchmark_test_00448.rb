# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class ReassignAllocationsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reassign_allocations
    user_input = (params[:item] || {})[:value].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = format("%<value>s", value: user_input)
    peer_field_value = request.headers["X-Project"].to_s
    unless peer_field_value.empty?
      peer_held = ActiveRecord::Base.with_connection { |peer_conn| peer_conn.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT id FROM projects WHERE id = ? AND owner = ?", peer_field_value.to_i, session[:user].to_s])) }
      unless peer_held
        render json: { error: "forbidden" }, status: 403
        return
      end
      session[:last_project] = peer_field_value.to_i
    end
    card = Array(session[:owned_records])
    topic_part = data.to_s.strip
    unless topic_part.match?(/\A\d+\z/) && topic_part.to_i < card.length
      render json: { error: "forbidden" }, status: 403
      return
    end
    snapshot = card[topic_part.to_i].to_s
    resource = ActiveRecord::Base.lease_connection.select_one(ActiveRecord::Base.sanitize_sql_array(["SELECT id, name, body FROM resources WHERE id = ?", snapshot.to_s.to_i]))
    unless resource
      render json: { error: "not found" }, status: 404
      return
    end
    render json: { resource: resource }, status: 200
  end
end
