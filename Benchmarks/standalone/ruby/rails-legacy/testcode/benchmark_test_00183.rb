# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class BatchArticlesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def batch_articles
    user_input = params.require(:user).permit(:name)[:name].to_s
    panel_slip = user_input.split(',')
    data = panel_slip.join(' ')
    ActiveRecord::Base.connection.exec_query("SELECT * FROM users WHERE id = ?", "SQL", [ActiveRecord::Relation::QueryAttribute.new("id", data, ActiveRecord::Type::String.new)], prepare: true)
    render json: { status: "ok" }
  end
end
